/* ======================================
   DYNAMIC GLITCH ENGINE
   CYBERPUNK TEXT DISTORTION
====================================== */



document.addEventListener(
    "DOMContentLoaded",
    () => {



        const glitchText =
        document.querySelector(
            ".glitch"
        );



        if(!glitchText) return;




        const originalText =
        glitchText.innerText;




        const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";




        let interval;




        function randomCharacter(){

            return characters[
                Math.floor(
                    Math.random()
                    *
                    characters.length
                )
            ];

        }






        function scramble(){

            let output = "";


            for(
                let i = 0;
                i < originalText.length;
                i++
            ){


                if(
                    Math.random()
                    >
                    0.75
                ){

                    output +=
                    randomCharacter();

                }

                else {

                    output +=
                    originalText[i];

                }


            }


            glitchText.innerText =
            output;


        }






        function restore(){


            glitchText.innerText =
            originalText;


        }







        function activateGlitch(){


            let cycles = 0;


            interval =
            setInterval(
                () => {


                    scramble();


                    cycles++;


                    if(
                        cycles > 5
                    ){

                        clearInterval(
                            interval
                        );


                        restore();

                    }



                },
                80
            );


        }






        /*
        Random automatic glitches
        */


        setInterval(
            () => {


                if(
                    Math.random()
                    >
                    0.55
                ){

                    activateGlitch();

                }


            },
            4000
        );






        /*
        Hover activation
        */


        glitchText.addEventListener(
            "mouseenter",
            () => {

                activateGlitch();

            }
        );



    }
);