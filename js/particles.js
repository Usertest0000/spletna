/* ======================================
   DIGITAL PARTICLE SYSTEM
   SUBTLE CYBERPUNK ATMOSPHERE
====================================== */



document.addEventListener(
    "DOMContentLoaded",
    () => {



        const canvas =
        document.createElement(
            "canvas"
        );


        canvas.classList.add(
            "particle-layer"
        );


        document.body.appendChild(
            canvas
        );



        const ctx =
        canvas.getContext(
            "2d"
        );



        let width;
        let height;



        function resize(){


            width =
            canvas.width =
            window.innerWidth;


            height =
            canvas.height =
            window.innerHeight;


        }



        resize();


        window.addEventListener(
            "resize",
            resize
        );





        const particles = [];



        const amount = 45;





        class Particle {


            constructor(){


                this.x =
                Math.random()
                *
                width;


                this.y =
                Math.random()
                *
                height;


                this.size =
                Math.random()
                *
                2
                +
                0.5;



                this.speedX =
                (Math.random()
                -
                .5)
                *
                .25;



                this.speedY =
                (Math.random()
                -
                .5)
                *
                .25;



            }





            update(){


                this.x +=
                this.speedX;


                this.y +=
                this.speedY;




                if(
                    this.x < 0 ||
                    this.x > width
                ){

                    this.speedX *= -1;

                }



                if(
                    this.y < 0 ||
                    this.y > height
                ){

                    this.speedY *= -1;

                }


            }





            draw(){


                ctx.beginPath();


                ctx.arc(
                    this.x,
                    this.y,
                    this.size,
                    0,
                    Math.PI * 2
                );


                ctx.fillStyle =
                "rgba(0,0,0,0.12)";


                ctx.fill();


            }


        }







        for(
            let i = 0;
            i < amount;
            i++
        ){

            particles.push(
                new Particle()
            );

        }







        function connect(){


            for(
                let a = 0;
                a < particles.length;
                a++
            ){

                for(
                    let b = a;
                    b < particles.length;
                    b++
                ){


                    const dx =
                    particles[a].x -
                    particles[b].x;


                    const dy =
                    particles[a].y -
                    particles[b].y;



                    const distance =
                    Math.sqrt(
                        dx*dx +
                        dy*dy
                    );



                    if(
                        distance < 130
                    ){


                        ctx.beginPath();


                        ctx.moveTo(
                            particles[a].x,
                            particles[a].y
                        );


                        ctx.lineTo(
                            particles[b].x,
                            particles[b].y
                        );


                        ctx.strokeStyle =
                        "rgba(0,0,0,0.04)";


                        ctx.stroke();


                    }


                }

            }


        }







        function animate(){


            ctx.clearRect(
                0,
                0,
                width,
                height
            );



            particles.forEach(
                particle => {

                    particle.update();

                    particle.draw();

                }
            );



            connect();



            requestAnimationFrame(
                animate
            );


        }





        animate();




    }
);