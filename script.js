const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let scale = 14;
let pulse = 0;

function heart(x, y, size) {

    let text = "chsmis baddie";

    ctx.font = "bold 10px Arial";
    ctx.fillStyle = "#ff9fcf";

    for (let i = 0; i < 360; i++) {

        let angle = i * Math.PI / 180;

        let hx = 16 * Math.pow(Math.sin(angle),3);

        let hy =
        13*Math.cos(angle)
        -5*Math.cos(2*angle)
        -2*Math.cos(3*angle)
        -Math.cos(4*angle);


        let px = x + hx * size;
        let py = y - hy * size;


        ctx.fillText(
            text,
            px,
            py
        );
    }
}


function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    pulse += 0.05;

    let beat =
    scale + Math.sin(pulse)*1.5;


    heart(
        canvas.width/2,
        canvas.height/2,
        beat
    );


    requestAnimationFrame(animate);
}


animate();
