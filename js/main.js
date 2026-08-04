/* ======================================
   MAIN WEBSITE SCRIPT
   VOID ARCHIVE SYSTEM
====================================== */



document.addEventListener(
    "DOMContentLoaded",
    () => {



        console.log(
            "%c SYSTEM ONLINE ",
            "background:#111;color:#fff;padding:10px;font-size:14px;"
        );




        /*
        Dynamic footer year
        */

        const year = document.querySelector(
            "footer"
        );


        if(year){

            const currentYear =
            new Date().getFullYear();


            year.innerHTML =
            year.innerHTML.replace(
                "2026",
                currentYear
            );

        }






        /*
        Add loaded class
        */

        document.body.classList.add(
            "loaded"
        );






        /*
        Navigation hover signal
        */


        const links =
        document.querySelectorAll(
            "nav a"
        );


        links.forEach(
            link => {


                link.addEventListener(
                    "mouseenter",
                    () => {

                        console.log(
                            "ACCESS:",
                            link.innerText
                        );

                    }
                );


            }
        );






        /*
        Prevent image dragging
        (useful later for assets)
        */


        document
        .querySelectorAll("img")
        .forEach(
            img => {

                img
                .setAttribute(
                    "draggable",
                    "false"
                );

            }
        );






        /*
        Scroll reveal observer
        */

        const sections =
        document.querySelectorAll(
            "section"
        );


        const observer =
        new IntersectionObserver(
            entries => {


                entries.forEach(
                    entry => {


                        if(
                            entry.isIntersecting
                        ){

                            entry.target
                            .classList
                            .add(
                                "visible"
                            );

                        }


                    }
                );


            },
            {
                threshold:.15
            }
        );



        sections.forEach(
            section =>
            observer.observe(section)
        );



    }
);