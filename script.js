const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d")
const notif = document.getElementById("notif")
const printBtn = document.getElementById("printBtn");

let dimension = Math.max(window.innerWidth,window.innerHeight)-30;
canvas.width = canvas.height = 0;

function notify(message){
    notif.textContent = message;
}

document.getElementById("inputImg").addEventListener("change",function (e){
    const file = e.target.files[0];
    if(!file){
        notify("File not uploaded");
        return;
    }
    if(file.size>5000000){
        notify("File greater than 5mb");
        return;
    }
    
    const reader = new FileReader();
    console.log(reader);
    reader.onload = function (ev){
        const img = new Image();
        img.src = ev.target.result;
        console.log(img.src);
        
        img.onload = function(){
            let canvas2 = document.getElementById("canvas2");
            let ctx2 = canvas2.getContext("2d");

            let width = 100;
            let scale = width/img.width;
            let height = scale*img.height;
            canvas2.height = height;
            canvas2.width = width;  
            if(dimension===window.innerWidth-30){
                canvas.width = window.innerWidth -30;
                canvas.height = img.height*(canvas.width/img.width);
            }
            else{
                canvas.height = window.innerHeight -30;
                canvas.width = img.width*(canvas.height/img.height);
            }

            ctx.fillStyle = "#dddddd";
            ctx.fillRect(0,0,canvas.width,canvas.height)

            ctx2.drawImage(img,0,0,width,height);
            const imageData = ctx2.getImageData(0,0,width,height).data;
            console.log(imageData);
            let maxRadius = canvas.width/width/2;

            for(let i = 0;i<height;i++){
                for(let j = 0;j<width;j++){
                    let k = 4*(i*width + j);
                    let r = imageData[k];
                    let g = imageData[k+1];
                    let b = imageData[k+2];
                    let brightness = (r+g+b)/3;

                    let currRadius = ((256-brightness)/256)*maxRadius;
                    
                    let currPosx = (i/(height-1))*canvas.height;
                    let currPosy = (j/(width-1))*canvas.width;
                    ctx.beginPath();
                    ctx.arc(currPosy,currPosx,currRadius,0, Math.PI*2);
                    ctx.stroke();
                    // ctx.fillStyle = "black"
                    // ctx.fill();
                }
            }
            printBtn.disabled = false;
        }
    }
    reader.readAsDataURL(file);
})

function printCanvas() {
    if(canvas.width==0){
        notify("Upload Image");
        return;
    }
    const dataUrl = canvas.toDataURL("image/png");

    const windowContent = `
        <html>
        <head>
            <title>Print Canvas</title>
            <style>
                body{
                    margin:0;
                    display:flex;
                    justify-content:center;
                    align-items:center;
                    height:100vh;
                }
                img{
                    max-width:100%;
                }
            </style>
        </head>
        <body>
            <img src="${dataUrl}" onload="window.print();window.close()">
        </body>
        </html>
    `;

    const printWindow = window.open("", "", "width=800,height=600");
    printWindow.document.write(windowContent);
}
/*
0         -- 256  - brightness
maxRadius -- 0    - radius
*/